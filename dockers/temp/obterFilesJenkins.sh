rm -r files_jenkins
git clone https://EdmarJr@bitbucket.org/magmatecnologia/backup_files_jenkins.git files_jenkins
cd files_jenkins
mv backup.zip ../
cd ..
rm -r files_jenkins/
unzip backup.zip
rm -r backup.zip
chmod -R 7777 files_jenkins/