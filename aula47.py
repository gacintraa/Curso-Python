# Exercicio
# Jogo para adivinhar a palavra secreta

palavra_secreta0 = ''
palavra_secreta = palavra_secreta0.lower()
palavra_formada = ''
tentativas = 0


for i in range(len(palavra_secreta)):
    palavra_formada += '*'


while palavra_formada != palavra_secreta:

    letra = input('Digite uma letra: ').lower()
    tentativas += 1

    if letra.isdigit():
        print('Digite apenas uma letra')
        continue

    if len(letra) > 1:
        print('Digite apenas uma letra')
        continue

    if letra in palavra_secreta:
        for j in range(len(palavra_secreta)):
            if letra == palavra_secreta[j]:
                palavra_formada = f'{palavra_formada[:j]}{letra}{palavra_formada[j+1:]}'

    print(f'Palavra formada: {palavra_formada}')

print('Voce ganhou!!')
print(f'A palavra secreta era: {palavra_secreta0}')
print(f'Tentativas: {tentativas}')


'''
Solucao dele

import os

palavra_secreta = 'perfume'
letras_acertadas = ''
numero_tentativas = 0

while True:
    letra_digitada = input('Digite uma letra: ')
    numero_tentativas += 1

    if len(letra_digitada) > 1:
        print('Digite apenas uma letra')
        continue

    if letra_digitada in palavra_secreta:
        letras_acertadas += letra_digitada
    
    palavra_formada = ''
    for letra_secreta in palavra_secreta:
        if letra_secreta in letras_acertadas:
            palavra_formada += letra_secreta
        else:
            palavra_formada += '*'

    print('Palavra formada: ', palavra_formada)

    if palavra_formada == palavra_secreta:
        os.system('clear')
        print('Voce ganhou!! Parabens!')
        print('A apalvra era ', palavra_formada)
        print('Tentativas: ', numero_tentativas)
        letras_acertadas = ''
        numero_tentativas = 0
'''