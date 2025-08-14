# Exercicio
# Iterando strings com while

#       0123456789....
nome = 'Gabriel Cintra'
#       .....987654321

# tamanho_nome = len(nome)
# print(nome)
# print(tamanho_nome)
# print(nome[11])

count = 0
nome3 = ''
while count < len(nome):

    nome2 = f'*{nome[count]}'
    nome3 = nome3 + nome2
    count += 1 

print(nome3)

##### Solucao dele

# indice = 0
# novo_nome = ''
# while indice < len(nome):
#     letra = nome[indice]
#     novo_nome += f'*{letra}
#     indice += 1

# print(novo_nome) 

######### acertei tudo chupaaaaaaaaa