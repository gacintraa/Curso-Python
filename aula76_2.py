# Manipulando chaves e valores em dicionários

pessoa = {} 

print(pessoa)

pessoa['nome'] = 'Gabriel Cintra' # podemos inserir valores depois da chave dict ja estar criada 

chave = 'sobrenome'

pessoa[chave] = 'Cintra'
pessoa['ultimonome'] = 'Oliveira'

print(pessoa)

del pessoa['ultimonome']

print(pessoa)
print(pessoa['nome'])
# print(pessoa['nome1']) # KeyError: nao existe essa chave no dicionario 
print(pessoa[chave])

print(pessoa.get('ultimonome', None))
print(pessoa.get('ultimonome', 'Nao existe'))
if pessoa.get('ultimonome') is None:
    print('NE')
else:
    print(pessoa['ultimonome'])