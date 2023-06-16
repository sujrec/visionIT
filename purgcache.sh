#!/bin/bash

#Auth Keys
authEmail="sarfaraz@yelko.com"
authKey="cfc39305e94bf0d0192ecbf5d501bfa074433"
parametersVariable="-H X-Auth-Email:$authEmail -H X-Auth-Key:$authKey"

#Additional Options
contentType="\"Content-Type:application/json"\"
dataFile='{"purge_everything":true}'

#Zone IDs
allZones=("fa433af2ee5822f33d31eaf49ca036d4", "5631575905d9ce522aa608e06856dd6f")

#Purge Cache for each zone
for zoneId in ${allZones[@]};
do
  websiteVariable="https://api.cloudflare.com/client/v4/zones/$zoneId/purge_cache"
  entireURL="curl -X POST "$websiteVariable" "$parametersVariable" -H "$contentType" --data "'$dataFile'" "
  echo "Entire URL IS: $entireURL"
  result=`$entireURL`
  eval $entireURL
done

