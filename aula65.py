# Introducao as funcoes (def)
# Funcoes sao trechos de codigo usados para
# replicar determinada acao ao longo do codigo
# Elas podem receber valores para parametros (argumentos)
# e retornar um valor especifico.
# Por padrao, funcoes python retornam None

# Nao é usual comecar nome de funcoes com maiusculo (nada)

# def Print():
#     print('Varias0')
#     print('Varias1')
#     print('Varias2')

# Print()
# Print()
# Print()


# def imprimir(a, b, c): #a, b e c sao os parametros
#     print('Varias1')
#     print('Varias2')
#     print(a, b, c)

# imprimir(1, 2, 3) # os valores que colocarmos dentro do parenteses sao os valores dos parametros (valor = argumento)
# imprimir(4, 5, 6)

def saudacao(nome):
    print(f'Ola, {nome}')

saudacao('Gabirel')
saudacao('Gustavo')
# saudacao() # se rodarmos assim da erro pq nao definimos um argumento pro parametro que a funcao tem
# podemos alterar isso se fizermos: 

def saudacao2(nome='Sem nome'):
    print(f'Ola, {nome}')

saudacao2() # agora nao da erro 