# Exercicio com funcoes

# Crie uma funcao que multiplixa todos os argumentos
# nao nomeados recebidos
# Retorne o total pra uma variavel e mostre o valor
# da variavel

# Crie uma funcao que fala se o numero e par ou impar.
# Retorne se o numero e par ou impar

# 1 

def multiplicar(*args):
    total = 1 
    for num in args:
        total *= num
    return total

numeros = 1, 2, 3, 4
resultado = multiplicar(*numeros)
print(resultado)

# 2

def par_impar(x):
    if x % 2 == 0:
        return 'Par'
    return 'Impar'

teste = par_impar(2)
print(teste)

# Resposta dele
'''
def multiplicar(*args):
    total = 1
    for numero in args:
        total *= numero
    return total


multiplicação = multiplicar(10, 2, 3, 4, 5)
print(multiplicação)


# Crie uma função fala se um número é par ou ímpar.
# Retorne se o número é par ou ímpar.
def par_impar(numero):
    multiplo_de_dois = numero % 2 == 0

    if multiplo_de_dois:
        return f'{numero} é par'
    return f'{numero} é ímpar'


outro_par_impar = par_impar
dois_e_par = outro_par_impar(2)
print(dois_e_par)
print(par_impar(3))
print(par_impar(15))
print(par_impar(16))

print(par_impar is outro_par_impar)
'''