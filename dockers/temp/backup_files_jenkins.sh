FILENAME = "./backups_jenkins/old_backup.zip"
[ -f $FILENAME ] && rm $FILENAME
mv ./backups_jenkins/backup.zip old_backup.zip
zip -r ./backups_jenkins/backup.zip ./files_jenkins
rm -r ./backups_jenkins/.git
cd ./backups_jenkins
git init
git remote add origin https://EdmarJr:ed020893@bitbucket.org/magmatecnologia/backup_files_jenkins.git
git add *
git commit -m "primeiro commit"
git push --set-upstream origin master
git push origin master -f
pause;