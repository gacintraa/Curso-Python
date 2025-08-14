'''
args - argumentos nao nommeados
* - *args (empacotamento e desempacotamento)
'''

def soma(*args): # assim podemos colocar quantos argumentos quisermos
    total = 0 
    for num in args:
        total += num

    return total

soma(1, 2, 3, 4, 5, 6)

soma1234 = soma(1, 2, 3, 4)
print(soma1234)

# temos uma funcao que faz isso ja de somar

# print(sum(1, 2, 3, 4)) # a funcao soma so aceita 2 argumentos

numeros = 1, 2, 3, 4, 5, 6, 7, 8
# outra_soma = soma(numeros) # isso nao funciona pois estamos colocando uma lista dentro da outra (*args)
# print(outra_soma)

outra_soma = soma(*numeros) # isso desempacota os valores
print(outra_soma)
print(sum(numeros))


