# Exercício - sistema de perguntas e respostas

perguntas = [
    {
        'Pergunta': 'Quanto é 2+2?',
        'Opções': ['1', '3', '4', '5'],
        'Resposta': '4',
    },
    {
        'Pergunta': 'Quanto é 5*5?',
        'Opções': ['25', '55', '10', '51'],
        'Resposta': '25',
    },
    {
        'Pergunta': 'Quanto é 10/2?',
        'Opções': ['4', '5', '2', '1'],
        'Resposta': '5',
    },
]

## Meu Método 
# qtd_acertos = 0

# for i in range(len(perguntas)):
    
#     print(f'{perguntas[i]['Pergunta']}\n')

#     for j in range(len(perguntas[i]['Opções'])):

#         print(f'{j}) {perguntas[i]['Opções'][j]}')

#         if perguntas[i]['Opções'][j] == perguntas[i]['Resposta']:
#             resposta_correta = str(j) + ') ' + perguntas[i]['Opções'][j]
    
#     resposta = input('\nEscolha uma opção: ')

#     if resposta == perguntas[i]['Resposta']:
#         print('Acertou! :)\n')
#         qtd_acertos += 1
#     else:
#         print(f'Errou\nA resposta correta era: {resposta_correta} :/\n')

# print(f'Voce acertou {qtd_acertos} de {len(perguntas)} perguntas. Parabéns!')

## Método dele 

qtd_acertos = 0

for pergunta in perguntas:
    print('Pergunta:', pergunta['Pergunta'])
    print()

    opcoes = pergunta['Opções']

    for i, opcao in enumerate(opcoes):
        print(f'{i})', opcao)

    print()

    escolha = input('Escolha uma opção: ')

    acertou = False
    escolha_int = None
    qtd_opcoes = len(opcoes)
    
    if escolha.isdigit():
        escolha_int = int(escolha)

    if escolha_int is not None:
        if escolha_int >= 0 and escolha_int < qtd_opcoes:
            if opcoes[escolha_int] == pergunta['Resposta']:
                acertou = True

    if acertou:
        qtd_acertos += 1
        print('Acrertou')
    else:
        print('Errou')

print('Você acertou', qtd_acertos)
print('de', len(perguntas), 'perguntas.')