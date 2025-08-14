# Métodos úteis dos dicionários em Python
# len - quantas chaves
# keys - iterável com as chaves
# values - iterável com os valores
# items - iterável com chaves e valores
# setdefault - adiciona valor se a chave não existe
# copy - retorna uma cópia rasa (shallow copy)
# get - obtém uma chave
# pop - Apaga um item com a chave especificada (del)
# popitem - Apaga o último item adicionado
# update - Atualiza um dicionário com outro

p1 = {
    'nome': 'Gabriel',
    'sobrenome': 'Cintra',
    # 'idade': 21,
}

print(p1['nome'])
print(p1.get('nome')) # PEga os valores da chave

print(p1.get('idade', 'Nao tem'))

# sobrenome = p1.get('sobrenome')
# sobrenome2 = p1['sobrenome']
nome = p1.pop('nome') # Apaga uma chave do dict
# print(sobrenome)
# print(sobrenome2)
print(nome)
print(p1)

ultima_chave = p1.popitem() # Exclui a ultima chave do dcionario
print(ultima_chave)
print(p1)

p1.update({
    'nome':'novo valor',
    'ano': 2000, # podemos adicionar novas chaves tb
})
print(p1)

p1.update(nome='outro novo valor', sexo='M') # outro jeito de usar
print(p1)

tuple = (('nome', 'penultimo novo valor'), ('altura', 1.75))
p1.update(tuple)
print(p1)

lista = [['nome', 'ultimo novo valor'], ['altura', 1.765]]
p1.update(lista)
print(p1)

