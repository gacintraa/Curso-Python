# Generator expression
# São funções que sabem pausar  

iterable = ['Eu', 'Tenho', '__iter__']

iterator = iter(iterable)
# generator = [n for n in range(100)] # Assim fica muito grande pra salvar na memória, e se não usamos todos os valores ao mesmo tempo pode ser ruim
generator = (n for n in range(1000))
lista = [n for n in range(1000)]
# print(lista)
# print(generator)

import sys # assim conseguimos usar uma função que pegamos o tamanho que ocupa na memória

print(sys.getsizeof(lista))
print(sys.getsizeof(generator))

print(next(generator))
print(next(generator))
print(next(generator))
...

for n in generator:
    ...
    # print(n)

# com o generator não conseguimos acessar os indices del