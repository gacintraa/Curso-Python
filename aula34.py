# repeticoes 
# while
# executa uma acao enquanto ela for verdadeira 
# tomar cuidado com o looping infinito

condicao = True
while condicao: # isso gera um looping pois vai rodar enquanto a condicao for verdadeira 
    # looping infinito
    # print(1)
    # print(2)
    # print(3)
    nome = input('Qual o seu nome: ') # o input espera o resuldado, e uma maneira de "parar" o looping infinito
    print(f'Seu nome e {nome}')

    # break # essa para o while mais proximo
    if nome == 'sair':
        break

# ctrl + c: ele forca a parada do programa
print('fimm')