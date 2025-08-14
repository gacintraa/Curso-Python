'''
Retorno de valores das funcoes (return)
'''

# variavel = print('Gabriel') # Isso ocorre pois print e uma 
# # funcao feita para mostrar um valor na tela, ele nao tem nenhum vlor

# print(variavel) 

'''
def soma(x, y):
    print(x + y)

# variavel = soma(1, 2)
# variavel = int('1') # essa funcao retorna um valor inteiro por isso nao fica none

soma1 = soma(2, 2) # apesar de rodar a funcao ele nao atribui nenhum valor por isso o print na tela 
soma2 = soma(3, 3)

print(soma1 + soma2) # como somamos none com none da erro 
'''

def soma(x, y):
    print(2+2)
    if x > 10:
        return [10, 20] # podemos ter outro return em um if 
    
    return x + y # a funcao retorna esse valor
    print(1+1) # o return tecnicamente e o fim da funcao, o que vem depois nao roda 

soma1 = soma(2, 2) # agora sim a funcao retorna um valor 
soma2 = soma(3, 3)
print(soma1 + soma2)
print(soma(11, 55))