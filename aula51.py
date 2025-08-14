# Desempacotamento + tuples (tuplas)

nomes = ['Ga', 'Gu', 'Silva']

# nome1, nome2, nome3 = nomes # ele seleciona na ordem da lista e atribui para cada nome
# print(nome2)

# nome1, nome2 = nomes
# print(nome1) # isso da erro pois o tamanho da lista e maior

# nome1, nome2, nome3, nome4 = nomes
# print(nome2) # isso da erro pois o tamanho da lista e menor

# nome1, *resto = nomes # o asterisco seleciona o restante
# print(nome1, resto)

# *resto2, nome_f = nomes
# print(resto2, nome_f)

nome1, *_ = nomes # modelo mais usado por desenvolvedores
print(nome1, _)

_, nome2, *_ = nomes
print(nome2)

_, _, nome3, *_ = nomes
print(nome3)