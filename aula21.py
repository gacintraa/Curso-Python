# Operadores logicos
# and (e) or (ou) not (nao)
# And = Todas as condicoes precisam ser verdadeiras para ser verdadeira
# Caso contrario e falsa
# None = Valor que nao existe

entrada = input('[E]ntrar [S]air: ')
senha_digitada = input('Senha: ')
senha_permitida = '123456'

# if so e executado quando a condicao for True
if entrada == 'E' and senha_digitada == senha_permitida:
    print('Entrar')
else:
    print('Sair')

# Sao considerado falsy (nao falsos mas admitidos como falsos)
# 0 0.0 '' False none 

print(True and True and True) # True

# Avaliacao de curto circuito (economiza recurso)
# Ele so avalia ate o false
print(True and False and True) # False

print(bool(0)) # False
print(bool('')) # False 
print(bool(' ')) # True pq tem um espaco

print(True and 0 and True) # retorna o 0