# Módulos padrão do Python (import, from, as e *)
# https://docs.python.org/3/py-modindex.html
# inteiro - import nome_modulo
# Vantagens: você tem o namespace do módulo
# Desvantagens: nomes grandes

# import sys

# sys.exit() #sai do programa
# print(123)

# print(sys.platform)
# platform = 'a minnha'
# print(platform)

# from sys import exit, platform # isso aqui permite usar a variuavel sem usar o nome da lib dela antes
# # platform = 'a minnha' # ter uma variavel com o mesmo nome impede de usar a funcao improtada
# print(platform)

# exit()
# print(123)

# import sys
# print(sys)
# # sys = 'teste' # sobrescreve o modulo
# print(sys) 

# import sys as s # assim renomeamos o nome do modulo

# from sys import exit as ex
# from sys import platform as pf

# print(pf)

# from sys import * # ma pratica pois importa tudo
# print(platform)
# exit()

# essa e uma ma pratica