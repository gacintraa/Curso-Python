# Exercicio
# Lista de compra

import os

valores = 'ial'
lista =[]

while True:

    action = input('Selecione uma opção \n [i]nserir [a]pagar [l]istar: ')

    if action == 'i':
        os.system('cls')
        lista.append(input('Valor: '))

    if action == 'a':
        os.system('cls')
        apagar = input('Selecione o indice a ser apagado: ')
        try:
            apagar = int(apagar)
            lista.pop(apagar)
        except:
            print('Não foi possivel apagar esse índice')

    if action == 'l':
        os.system('cls')
        if len(lista) != 0:
            for ind, nome in enumerate(lista):
                print(ind, nome)
        else:   
            print('Não há nada para listar')

    if len(action) > 1 or action not in valores:
        print('Insira um argumento valido')
            

###### Solucao dele

# import os

# lista = []

# while True:
#     print('Selecione uma opção')
#     opcao = input('[i]nserir [a]pagar [l]istar: ')

#     if opcao == 'i':
#         os.system('clear')
#         valor = input('Valor: ')
#         lista.append(valor)
#     elif opcao == 'a':
#         indice_str = input(
#             'Escolha o índice para apagar: '
#         )

#         try:
#             indice = int(indice_str)
#             del lista[indice]
#         except ValueError:
#             print('Por favor digite número int.')
#         except IndexError:
#             print('Índice não existe na lista')
#         except Exception:
#             print('Erro desconhecido')
#     elif opcao == 'l':
#         os.system('clear')

#         if len(lista) == 0:
#             print('Nada para listar')

#         for i, valor in enumerate(lista):
#             print(i, valor)
#     else:
#         print('Por favor, escolha i, a ou l.')