# Eercicios
# Crie funcoes que duplicam, triplicam e quadriplicam
# o numero recebido como parametro

# def duplicar(x):
#     valor = 2*x
#     return valor 

# def triplicar(x):
#     valor = 3*x
#     return valor 

# def quadruplicar(x):
#     valor = 4*x
#     return valor 

# def funcoes(funcao, valor):
#     return funcao(valor)

def multiplicar1(fator):
    def multiplicar2(valor):
        return fator * valor
    return multiplicar2

for x in range(10):
    multiplicador = multiplicar1(x)
    print(multiplicador(4))

# Solucao dele
'''
def criar_multiplicador(multiplicador):
    def multiplicar(numero):
        return numeros * multiplicador
    return multiplicar


duplicar = criar_multiplicador(2)
triplicar = criar_multiplicador(3)
quadruplicar = criar_multiplicador(4)

print(duplicar(2))
print(triplicar(2))
print(quadruplicar(2))
'''