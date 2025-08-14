# List comprehension em Python
# List comprehension é uma forma rápida pra criar listas
# a partir de iteráveis

# print(list(range(10)))

lista = []

for numero in range(10):
    lista.append(numero)

# print(lista)

# Agora veremos a list comprehension

lista = [1 for numero in range(10)] # inclui o numero 1 for todos numeros no range 10
print(lista)

lista2 = [numero for numero in range(10)]
print(lista2)

lista3 = [
    numero * 2
    for numero in range(10)
]
print(lista3)