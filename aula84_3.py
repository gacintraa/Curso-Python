# Nos filtros vc escolhe o  que entra numa lista, filtrando o que não quer

import pprint

def p(v):
    pprint.pprint(v, sort_dicts=False, width=40) # curiosidade pra ajudar os prints nessa aula 

lista = [n for n in range(10) if n < 5]
p(lista)

print()
print()

produtos = [
    {'nome': 'p1', 'preco': 20, },
    {'nome': 'p2', 'preco': 10, },
    {'nome': 'p3', 'preco': 30, },
]

novos_produtos = [
    {**produto, 'preco': produto['preco'] * 1.05}
    if produto['preco'] > 20 else {**produto}
    for produto in produtos
    # if produto['preco'] > 10
    if (produto['preco'] >= 20 and produto['preco'] * 1.05) > 10
]

p(novos_produtos)
