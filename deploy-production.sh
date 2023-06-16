#!/bin/bash
/bin/bash  -c "npm run prepare"
/bin/bash  -c "npm run deploy"

echo "Clearing Cache."
bash purgcache.sh
