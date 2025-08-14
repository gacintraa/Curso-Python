# tuplas
# tipo tupla - ua lista imutavel
# tupla e mais eficiente caso vc nao latere os valores da lista

# nomes =  ['Ga', 'Gu', 'Silva']
# _, _, nome3, *_ = nomes
# print(nome3)

nomes =  'Ga', 'Gu', 'Silva' # assim cria-se o tipo tuple
# nomes =  ('Ga', 'Gu', 'Silva') # podemos usar o parenteses para representar uma tupla tb
# nomes = tuple(nomes) # podemos transformar uma lista em tuple
# nomes = list(nomes) # assim transformamos uma tuple em uma lista
# nomes[1] = 'GGG' # error pois o tuple nao e lista
_, _, nome3, *_ = nomes
print(nome3)
print(nomes[0])