#!/bin/sh

if [ -z "$REACT_APP_SERVER_BASE_URL" ]; then
  echo "Error: REACT_APP_SERVER_BASE_URL is not set."
  exit 1
fi

echo "Injecting runtime environment variables into index.html..."

CONFIG_BLOCK=$(cat << EOF
    <script id="enjaz-force-env-config">
      window._env_ = {
        REACT_APP_SERVER_BASE_URL: "$REACT_APP_SERVER_BASE_URL"
      };
    </script>
    <!-- END: ENJAZ FORCE Config -->
EOF
)
# Use sed to replace the config block in index.html
# Using pattern space to match across multiple lines
echo "$CONFIG_BLOCK" | sed -i.bak '
  /<!-- BEGIN: ENJAZ FORCE Config -->/,/<!-- END: ENJAZ FORCE Config -->/{
    /<!-- BEGIN: ENJAZ FORCE Config -->/!{
      /<!-- END: ENJAZ FORCE Config -->/!d
    }
    /<!-- BEGIN: ENJAZ FORCE Config -->/r /dev/stdin
    /<!-- END: ENJAZ FORCE Config -->/d
  }
' build/index.html
rm -f build/index.html.bak
