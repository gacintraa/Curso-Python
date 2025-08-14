# for e in

# texto = 'Python'

# i=0
# tamanho_string = len(texto)

# while i < tamanho_string: # o whilw nao e tao utilizado para lacos que sabemos quantas repeticoes terao
#     print(texto[1], i)

#     i += 1 

# senha_salva = '123456'
# senha_digitada = ''
# rep = 0

# while senha_salva != senha_digitada:
#     senha_digitada = input(f'Sua senha ({rep}x: )')

#     rep += 1

# print(rep)
# print('O laco acima pode ter repeticoes infinitas')

texto = 'Python'
novo_texto = ''

for letra in texto:# tudo o que ele recebe e iteravel. A letra e criada no texto do for e identifica o que esta sendo comparado
    novo_texto += f'*{letra}'
    print(letra)

print(novo_texto + '*')
