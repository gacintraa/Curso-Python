frase = 'O Python e uma linguagem de programacao ' \
        'multiparadigma.' \
        'Python foi criado por Guido van Rossum.'.lower()

# print(frase.count('Python')) # conta quantas vezes algo aparece na frase

i = 0
num_vezes = 0


while i < len(frase):
    count = frase.count(frase[i])
    letra_atual = frase[i]

    if letra_atual == ' ':
        i += 1
        continue

    if count > num_vezes:
        num_vezes = count
        num_letra = i

    i += 1

print(f'A letra que mais aparece é: {frase[num_letra]}')
print(f'Ela aparece {num_vezes} vezes')