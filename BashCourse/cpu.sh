#!/usr/bin/env bash


declare -A current=()
declare -A previous=()

read-proc() {
  while read -r key user nice system idle iowait \
   irq softirq steal guest guest_nice; do
    if [[ $key != cpu* ]]; then
      continue
    fi
  

    # Busy and Idle Times 
    busy=$((user + nice + system + irq + softirq + steal + guest + guest_nice))
    idle=$((idle + iowait))

    # store data
    current[$key]="$busy $idle"


    echo "$key busy=$busy idle=$idle"
    
  done < /proc/stat
}


read-proc
