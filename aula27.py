# Fatiamento de strings
#  012345678
#  Ola mundo
# -987654321
# Fatiemento [i:f:p] [::]
# Obs: A funcao len retorna a qtd de caracteres da str

variavel = 'Ola mundo'
print(variavel[4])
print(variavel[4:])
print(variavel[4:7]) # omite o 7 digito
print(len(variavel[2]))
print(len(variavel))
print(variavel[0:len(variavel):2])
print(variavel[-1:-10:-1]) # passo negativo vai de tras pra frente
print(variavel[::-1])


