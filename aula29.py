# Try/except
# try -> tenta eecutar o codigo
# except -> ocorreu algum erro ao tentar executar


# print(1234)
# print(234)
# int('a') # ao rodar o codigo para aqui pq da erro
# # isso se chama excecao

numero_str = input('Vou dobrar o numero que vc digitar: ')

# print(f'o dobro de {numero_str} e {numero_str*2}') # aqui daria erro pois o python sempre armazena input como string

# numero_float = float(numero_str)

# print(f'o dobro de {numero_str} e {numero_float*2}')

#numero_str.isdigit # isdigit checa se o usuario digitou apenas numero

# print(numero_str.isdigit()) # True se o usuario digitar um numero e false caso contrario

# if not numero_str.isdigit():
#     print('nao e numero')
# O if checa uma opcao e muda o fluxo do codigo

# try:
#     ... # "tente" executar esse codigo
# except:
#     ... # se o codigo der erro faca isso

try:
    print('STR:', numero_str)
    numero_float = float(numero_str) # o codigo vai ser executado ate aqui caso nao seja um numero
    print('FLOAT:', numero_float)
    print(f'o dobro de {numero_str} e {numero_float*2}')
except:
    print('Isso nao e um numero')

# um metodo fail fast (que e errar o mais rapido possivel)
# seria colocar o numerso_float na primeira linha, assim:

try:
    numero_float = float(numero_str) # o codigo vai ser executado ate aqui caso nao seja um numero
    print('STR:', numero_str)
    print('FLOAT:', numero_float)
    print(f'o dobro de {numero_str} e {numero_float*2}')
except:
    print('Isso nao e um numero')

