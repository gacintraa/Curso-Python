# Operadores Logicos
# not
# usado pra inverter expressoes 
# not True = False
# not False = True

senha = input('Senha: ')

if senha == '123456':
    print('Entrou')
else:
    print('Senha incorreta.')

# podemos inverter o codigo 

if senha != '123456':
    print('Senha Incorreta.')

if not senha:
    print('Voce nao digitou nada')

print(not True) # False
print(not 0) # True
print(not 1) # False