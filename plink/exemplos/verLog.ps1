param([string]$nameApp='2225')
plink.exe -ssh rocksoft.hopto.org -l root -pw ed020893 "tail -f /var/log/rock/$nameApp.log"
pause