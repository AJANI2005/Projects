#usr/bin/env bash

params=('*' '@' '#' '?' '-' '$' '!' '0' '_')

echo "Param => Stdout"
for (( i=0; i < ${#params[@]}; i++ )); do 
  echo -n "\$${params[i]} => "
  eval "echo \$${params[i]}"
done

