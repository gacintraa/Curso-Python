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

pessoa = {
    'nome': ['Gabriel', 'Gustavo'],
    'sobrenome':'Miranda 1',
    'sobrenome':'Miranda 2',
    'sobrenome':'Miranda 3', # Se criarmos chaves iguais somente o ultimo vai ser usado
    # 'idade': 10,
}

print(pessoa.__len__()) # retorna o tamanho do dict
print(len(pessoa)) # mesma coisa que o de cima

print(pessoa.keys()) # retorna as chaves do dict 
print(type(pessoa.keys())) # retorna as chaves do dict 
print(tuple(pessoa.keys())) # podemos transformar em tupla 

for chave in pessoa.keys(): # Assim ja funciona 
    print(chave)

for chave in pessoa: # Assim ele tb ja entende que queremos as chaves 
    print(chave)  

print(pessoa.values()) # Aq mostra os valores armazenados nas chaves
print(list(pessoa.values()))

for valor in pessoa.values(): # aqui pinrta os valores 
    print(valor)

print(pessoa.items()) # aqui ele salva printa a chave com seus valores 
print(list(pessoa.items()))

for chave, valor in pessoa.items():
    print(chave, valor)

pessoa.setdefault('idade', None)
print(pessoa['idade'])