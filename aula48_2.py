# Lista pt2
# Create, Read, Update, Delete (CRUD)


lista = [10, 20, 30, 40]
numero = lista[0] #Read (lendo)
print(lista[2])
print(numero)

lista[2] = 300
del lista[2] # nao e eficiente remover itens de listas muito grandes, pois a lista teria que mudar todos os indices
print(lista)

lista.append(50) # adiciona um numero ao final da lista
lista.pop() # Remove o ultimo elemento
lista.append(60)
lista.append('BBB')
# ultimo_valor = lista.pop()
ultimo_valor = lista.pop(3) # remove o 3 valor
print(lista, 'Removido: ', ultimo_valor)


