# enumerate - enumera iteraveis (indices)

lista = ['Ga', 'Gu', 'Silva']
lista.append('aaa')

lista_enumerada = (enumerate(lista))
# lista_enumerada = list(enumerate(lista, start= 10)) # comeca a enumerar a lista a partir do 10

print(lista_enumerada)

# print(next(lista_enumerada)) # iterador

# for item in lista_enumerada:
#     print(item)

# a gente consome os itens no iterador
# ou seja, usou uma vez ele segue pro proximo

# o mais correto seria
# for i in enumerate(lista):
#     indice, nome = i
#     print(indice, nome)

# o enumerate cira uma lista de tuplas com o numero e o item da lista
# tendo assim varias tuplas

for indice, nome in enumerate(lista):
    print(indice, nome)

# e o mesmo que 

for tupla_enumrada in enumerate(lista):
    for valor in tupla_enumrada:
        print(valor)