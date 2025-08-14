''' 
d - identidade do valor
none = nao valor
is e is not = e ou nao e (tipo, valor, identidade)
id = identidade
'''

v1 = 'a'
v2 = 'a'
print(id(v1))
print(id(v2))

'''
flag (bandeira) - marca um local 
none = nao valor
is e is not = e ou nao e (tipo, valor, identidade)
'''

condicao = True
passou_no_if = None

if condicao:
    passou_no_if = True 
    print('Faca algo')
else:
    # passou_no_if = None # Poderia ser falso
    print('Nao faca algo')


print(passou_no_if, passou_no_if is None) # assim conseguimos checar se ele entrou ou nao no if
print(passou_no_if, passou_no_if is not None)


if passou_no_if is None:
    print('Nao passou no if')
else:
    print('Passou no if')