FILENAME="./backups_jenkins/old_backup.zip"
apt install zip
mkdir -p backups_jenkins
[ -f $FILENAME ] && rm $FILENAME
cd backups_jenkins
[ ! -f "./.git" ] && git init && git remote add other https://EdmarJr:ed020893@bitbucket.org/magmatecnologia/backup_files_jenkins.git && git fetch other && git reset --hard remotes/other/master
cd ..
[ -f "./backups_jenkins/backup.zip" ] && mv ./backups_jenkins/backup.zip old_backup.zip
zip -r -T ./backup.zip ./files_jenkins
mv ./backup.zip ./backups_jenkins/backup.zip
[ -f "./backups_jenkins/.git" ] && rm -r ./backups_jenkins/.git
cd ./backups_jenkins
git init
git remote add origin https://EdmarJr:ed020893@bitbucket.org/magmatecnologia/backup_files_jenkins.git
git add *
git commit -m "primeiro commit"
git push --set-upstream origin master
git push origin master -f
pause;