# Listas em Python
# Tipo list - mutavel
# Suporta valores de qualquer tipo
#Conhecimentos reutilizaveis e fatiamento
#Metodos uteis: append, insert, pop, del, extend, ...

#        +01234
#        -54321
string = 'ABCDE' # 5 caracteres (len)

# e basicamente uma matriz 

#lista = list() # converte em lista

#         0     1       2       3    4
#        -5    -4      -3      -2   -1 
lista = [123, True, 'Gabriel', 2.2, []] # listas sao mutaveis 
# como se fosse uma string vazia
# print(bool(lista)) # se a lista estiver vazia ela e falsy

# print(lista, type(lista))
print(lista)
print(lista[2].upper(), type(lista[2]))

lista[-3] = 'Ga'
print(lista)
print(lista[2].upper(), type(lista[2]))
