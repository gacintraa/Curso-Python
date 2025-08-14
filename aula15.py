# Coletar dados do usuario
# funcao input

# input('Qual seu nome? ') #pede uma info no terminal
# nome = input('Qual o seu nome? ') #armazena a info que for inserida pelo usuario na variavel nome
# print(f'O seu nome e {nome}')
# print(f'O seu nome e {nome=}') # o igual faz printar o noem da variavel e seu valor

# numero_1 = input('Digite um numero ') # isso transformaria o numero em uma str
# numero_2 = input('Digite outro numero ')

# Uma alternativa seria 
numero_1 = int(input('Digite um numero ')) # isso aqui ajuda porem se o usuario digitar uma letra ele nao somaria
numero_2 = int(input('Digite outro numero ')) 

print(f'A soma dos numeros e {numero_1 + numero_2}') # quando fazemos isso ele concatena os numeros ao inves de somar pq as variaves sao str