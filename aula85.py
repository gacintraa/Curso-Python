# List comprehension com mais de um for

# lista  = []

# for x in range(3):
#     for y in range(3):
#         # lista.append(x, y) # assim nao funciona pq tenta inserir 2 argumentos em um indice só
#         lista.append((x, y))

# print(lista)

lista = [
    (x, y)
    for x in range(3)
    for y in range(3)
]

print(lista)

lista2 = [
    [letra for letra in 'Gabriel']
    for x in range(3)
]

print(lista2)