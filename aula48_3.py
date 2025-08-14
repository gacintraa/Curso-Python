# Lista pt3
# append = Adiciona um item ao final
# insert = Adiciona um item no indice escolhido
# pop = remove do final ou do indice escolhido
# del = apaga um indice
# clear = limpa a lista
# extend = estende a lista
# + = concatena listas 

lista = [10, 20, 30, 40]
lista.append('Ga')
nome = lista.pop()
# print(lista, lista.pop())
lista.append(123)
del lista[-1] # o 1 é sempre o ultimo item da lista
# lista.clear() # limpa a lista
lista.insert(0, 'Ga') # dois argumentos (local, valor)
# print(lista[5]) # da erro pois o indice ta fora do range dos valores da lista
# lista.insert(50000000, 5) # como o valor e muito maior q a lista ele coloca no final
print(lista)
