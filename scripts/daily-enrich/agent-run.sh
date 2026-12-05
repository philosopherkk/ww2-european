#!/bin/sh
# agent-run.sh — Mutex lock and time budget.
# The default lock ($HOME/.historyfirst-agent.lock) is the local GPU slot shared with historyfirst.
# Cloud era rounds set HF_AGENT_LOCK=$HOME/.worldwarpedia-enrich.lock and do not take that slot.
#
#   sh scripts/daily-enrich/agent-run.sh start worldwarpedia [minutes]
#   sh scripts/daily-enrich/agent-run.sh left worldwarpedia
#   sh scripts/daily-enrich/agent-run.sh end worldwarpedia
#
LOCK="${HF_AGENT_LOCK:-$HOME/.historyfirst-agent.lock}"
BUDGET="${HF_AGENT_BUDGET_MIN:-28}"
HARD="${HF_AGENT_HARD_MIN:-90}"
HB="${HF_AGENT_HB_MIN:-35}"
WAITSEC="${HF_AGENT_WAIT_SEC:-100}"
MAXWAIT="${HF_AGENT_MAXWAIT_MIN:-0}"
now=$(date +%s)

read_lock() {
  lk_key=$(sed -n 1p "$LOCK" 2>/dev/null)
  lk_at=$(sed -n 2p "$LOCK" 2>/dev/null)
  lk_hb=$(sed -n 3p "$LOCK" 2>/dev/null)
  lk_budget=$(sed -n 4p "$LOCK" 2>/dev/null)
  case "$lk_at" in ''|*[!0-9]*) lk_at=0 ;; esac
  case "$lk_hb" in ''|*[!0-9]*) lk_hb=$lk_at ;; esac
  case "$lk_budget" in ''|*[!0-9]*) lk_budget=$BUDGET ;; esac
  [ "$lk_budget" -gt "$HARD" ] && lk_budget=$HARD
  lk_age=$(( (now - lk_at) / 60 ))
  hb_age=$(( (now - lk_hb) / 60 ))
}

alive() {
  [ "$lk_age" -ge "$HARD" ] && return 1
  [ "$lk_age" -lt "$lk_budget" ] && return 0
  [ "$hb_age" -lt "$HB" ] && return 0
  return 1
}

write_lock() {
  printf '%s\n%s\n%s\n%s\n' "$1" "$2" "$3" "${4:-$BUDGET}" > "$LOCK"
}

case "$1" in
  start)
    key="$2"
    [ -n "${key}" ] || { echo "Usage: agent-run.sh start <key> [minutes]"; exit 2; }
    budget="$3"
    case "$budget" in
      ''|*[!0-9]*) budget=$BUDGET ;;
    esac
    [ "$budget" -lt 5 ] && budget=5
    [ "$budget" -gt "$HARD" ] && budget=$HARD
    # The opencode-cli count only protects the shared local-GPU lock.
    # A cloud round on its own lock must not stop because historyfirst is running.
    if [ "$LOCK" = "$HOME/.historyfirst-agent.lock" ]; then
      cli_n=$(pgrep -f 'opencode-cli run' 2>/dev/null | wc -l | tr -d ' ')
      case "$cli_n" in ''|*[!0-9]*) cli_n=0 ;; esac
      if [ "${cli_n}" -gt 1 ]; then
        echo "BUSY: ${cli_n} opencode-cli run processes already active; skipping to avoid local-model contention."
        exit 3
      fi
    fi
    WF="${LOCK}.wait.${key}"
    if [ -s "${LOCK}" ]; then
      read_lock
      if [ "${lk_key}" != "${key}" ] && alive; then
        [ -f "${WF}" ] || printf '%s\n' "$now" > "${WF}"
        w0=$(cat "${WF}" 2>/dev/null); case "$w0" in ''|*[!0-9]*) w0=$now ;; esac
        waited=$(( (now - w0) / 60 ))
        if [ "${waited}" -ge "${MAXWAIT}" ]; then
          rm -f "${WF}"
          echo "BUSY: ${lk_key} holds the lock (budget ${lk_budget}m, age ${lk_age}m). Stop immediately and report."
          exit 3
        fi
        i=0
        while [ "$i" -lt "$WAITSEC" ]; do
          sleep 5; i=$((i + 5))
          [ -f "${LOCK}" ] || break
          now=$(date +%s); read_lock
          alive || break
        done
        if [ -f "${LOCK}" ] && [ "${lk_key}" != "${key}" ] && alive; then
          echo "WAIT: ${lk_key} still running (${lk_age}m, hb ${hb_age}m)."
          exit 6
        fi
      elif [ "${lk_key}" != "${key}" ]; then
        echo "(took over expired lock from ${lk_key}, age ${lk_age}m, hb ${hb_age}m)"
      fi
    fi
    rm -f "${WF}"
    now=$(date +%s)
    write_lock "${key}" "$now" "$now" "$budget" || { echo "Cannot write ${LOCK}"; exit 2; }
    echo "GO: ${key} started $(date '+%Y-%m-%d %H:%M'), budget ${budget}m, finish before $(date -r $((now + budget * 60)) '+%H:%M')."
    ;;
  left)
    key="$2"
    [ -n "${key}" ] || { echo "Usage: agent-run.sh left <key>"; exit 2; }
    [ -f "${LOCK}" ] || { echo "NO_LOCK: lock missing or reaped. Stop edits and exit."; exit 2; }
    read_lock
    if [ "${lk_key}" != "${key}" ]; then
      echo "NOT_OWNER: lock belongs to ${lk_key}, not ${key}. Stop immediately without committing."
      exit 5
    fi
    write_lock "$lk_key" "$lk_at" "$now" "$lk_budget"
    rest=$(( lk_budget - lk_age ))
    if [ "${lk_age}" -ge $(( HARD - 10 )) ]; then
      echo "STOP: used ${lk_age}m (near hard cap ${HARD}m). Commit verified work, run end, and exit."
      exit 4
    fi
    if [ "${rest}" -le 0 ]; then
      echo "TIMEUP: used ${lk_age}m (budget ${lk_budget}m). Do not start new edits; run tsc, commit verified work, end, and exit."
      exit 4
    fi
    echo "LEFT: ${rest}m remaining (${lk_key} used ${lk_age}m)."
    if [ "${rest}" -le 4 ]; then
      echo "Under 4m left: finish current verified item and wrap up; do not start a new chapter."
    fi
    ;;
  end)
    key="$2"
    [ -f "${LOCK}" ] || { echo "(lock already absent)"; exit 0; }
    read_lock
    if [ "${lk_key}" = "${key}" ]; then
      rm -f "${LOCK}" && echo "DONE: ${key} released lock after ${lk_age}m."
    else
      echo "Lock belongs to ${lk_key}, not ${key}; leaving untouched."
    fi
    ;;
  *)
    echo "Usage: agent-run.sh start <key> [minutes] | left <key> | end <key>"
    exit 2
    ;;
esac
