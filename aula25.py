# Interpolacao basica de strings
# s - string
# d e i - int
# f - float
# x e X - Hexadecimal (ABCDEF0123456789)

nome = 'Ga'
preco = 1000.9589586
variavel = 'Ga, o preco total foi R$1000.9589586'
variavel2 = '%s, o preco e R$%.2f' % (nome, preco) # podemos fazer tb assim

print(variavel2)

print('O hexadecimal de %d e %04x' %(15, 15)) # ele faz a conversao direto
print('O nome e %s e o preco e %i' % (nome, preco))