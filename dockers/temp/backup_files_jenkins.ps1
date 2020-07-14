$FileName = ".\backups_jenkins\old_backup.zip"
if (Test-Path $FileName) 
{
  Remove-Item $FileName
}
Rename-Item .\backups_jenkins\backup.zip old_backup.zip
Compress-Archive -Path .\files_jenkins -CompressionLevel Optimal -DestinationPath .\backups_jenkins\backup.zip
Remove-Item -Recurse -Force .\backups_jenkins\.git
cd .\backups_jenkins
git init
git remote add origin https://EdmarJr:ed020893@bitbucket.org/magmatecnologia/backup_files_jenkins.git
git add *
git commit -m "primeiro commit"
git push --set-upstream origin master
git push origin master -f
pause;