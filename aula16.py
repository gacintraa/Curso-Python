# Condicionais
# if / elif  / else 
# se / se nao se / se nao
# eles mudam o fluxo do codigo

entrada = input('Vc quer entrar ou sair? ')

if entrada == 'entrar': # o resultado vai ser true ou false e so vai entrar no codigo se for TRUE
    print('Vc entrou no sistema')
elif entrada == 'sair':
    print('Vc saiu do sistema')
else: # sempre a ultima opcao
    print('Nao digitou nem entrar nem sair')

print('fora do codigo')