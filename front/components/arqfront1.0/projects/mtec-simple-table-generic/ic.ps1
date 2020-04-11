if($args[0]) {
	$enderecoPackageJson = $args[0];
} else {
	$enderecoPackageJson = Read-Host -Prompt 'Digite o caminho para package.json'
}


Copy-Item $enderecoPackageJson -Destination $enderecoPackageJson".backup"
$versaoAtual = Get-Content $enderecoPackageJson | Select-String '("version": "[0-9].[0-9]).([0-9]+)(",)'| Foreach-Object {$_.Matches} | Foreach-Object {$_.Groups[2].Value}
$versaoAtual = [int]$versaoAtual
$proximaVersao = $versaoAtual + 1
((Get-Content $enderecoPackageJson) -replace '("version": "[0-9].[0-9].)([0-9]+)(",)', '$1XXXXXX$3').Replace('XXXXXX',$proximaVersao)| Out-File $enderecoPackageJson
pause