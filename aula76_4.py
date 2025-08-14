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

import copy 

d1 = {
    'c1': 1,
    'c2': 2,
    'l1': [0, 1, 2],
}

# d2 = d1 # indica que d2 aponta pra d1 

# d2['c1'] = 1000 
# print(d1) # alterar d2 afeta d1 tb 

# Para copiar temos o metodo copy

d2 = d1.copy() # Copia rasa, tudo que for imutavel ele copia
d2['c1'] = 1000 
print(d2) 
print(d1)

# Apesar de ter copiado a lista as duas listas apontam pra mesma lista na memoria, ou seja, mudar uma afeta a outra

d2['l1'][1] = 99999
print(d2)
print(d1)

# Assim usamos a lib copy

d3 = {
    'c1': 1,
    'c2': 2,
    'l1': [0, 1, 2],
}

d4 = copy.deepcopy(d3) # Assim copia todas as listas e tudo dentro do dict

d4['c1'] = 1000 
d4['l1'][1] = 9999
print(d3)
print(d4)