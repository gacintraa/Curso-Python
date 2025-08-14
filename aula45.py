# como o for funciona
# Iteravel = str, range, etc. (__iter__)
# Terador = quem sabe entregar um valor por vez
# next = me entregue o proximo valor
# iter = me entregue seu iterador

# texto = 'Gabriel'.__iter__() # o iter retorna um iterador q e outro objeto
# # texto = iter('Gabriel') # a mesma coisa que o de cima

# # o next chama o proximo valor que esta disponivel no iterador
# print(texto.__next__()) #poderia ser next(texto) da na mesma
# print(texto.__next__())
# print(texto.__next__())
# print(texto.__next__())
# print(texto.__next__())
# print(texto.__next__())
# print(texto.__next__())
# print(texto.__next__()) # aqui da o erro

# for letra in texto
texto = 'Gabriel' # iteravel
iterador = iter(texto) # iterador # primeira coisa que o for faz ele chama o iter do texto

# no for a primeira coisa que ele faz e dar o next no iterador
while True:
    try:
        print(next(iterador))
    except StopIteration: # so vai faer o except se for esse erro em especifico
        break

# esse e basicamente o for 