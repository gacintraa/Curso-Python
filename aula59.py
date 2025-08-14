# Desempacotamento em chamadas
# de metodos e funcoes

string = 'ABCD'
lista = ['Ga', 'Gu', 1, 2, 3, 'Si']
tupla = 'Python', 'e', 'legal'

# a, b, *_, ac, c = lista # o que vem depois do resto sempre e o ultimo, e caso tenha valores antes segue a contagem a partir do ultimo pra tras 
# print(a, c)

print(lista)
print('Ga', 'Gu', 1, 2, 3, 'Si')
print(*lista) # separa a listas e printa os valores com espacos
print(*string)

# for nome in lista:
#     print(nome, end=' ')

salas = [
    # 0        1
    ['Maria', 'Helena', ],  # 0
    # 0
    ['Elaine', ],  # 1
    # 0       1       2          3
    ['Luiz', 'João', 'Eduarda']  # 2
]

print(salas)
print(*salas, sep='\n')