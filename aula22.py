# Operadores logicos
# or (ou)
# or = qualquer condicao verdadeira avalia como verdadeira
# tb considera os valores falsy
# o if checa se um valor e bool basicamente
# Se qualquer valor for verdadeiro a linha inteira tb e considerada vdd

entrada = input('[E]ntrar [S]air: ')
senha_digitada = input('Senha: ')
senha_permitida = '123456'


# if so e executado quando a condicao for True
if (entrada == 'E' or entrada == 'e') and senha_digitada == senha_permitida: # quando temos um or e and na mesma linha a mesma pode ficar ambigua o certo e colocar entre parenteses 
    print('Entrar')
else:
    print('Sair')

print(True and 0 and True) # False (retorna o 0)
print(True or False or 0) # True 
print(0 or False or 'abc' or True) # abc (pois ele para de avaliar o que aparece primeiro)
print(0 or False or True or 'abc') # True

senha = input('Senha: ') or 'Sem senha' # se o usuario nao digitar nada ele volta 'Sem senha'
print(senha)