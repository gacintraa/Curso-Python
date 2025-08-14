from sys import path
import aula99_package # importar um package nao faz nada 

# print(__name__)
# print(*path, sep='\n')


import aula99_package.modulo
print(aula99_package.modulo.soma_do_modulo(1, 2))

# ou

from aula99_package import modulo
print(modulo.soma_do_modulo(1, 2))

# ou

from aula99_package.modulo import soma_do_modulo # assim ja funciona
print(soma_do_modulo(1, 2))

# ma pratica 

from aula99_package.modulo import *
print(variavel)