# Mapeamento de dados em list comprehension
# Mapeamento é mudar os dados de uma lista em outra lista 
# Portanto eles sempre vao ter os mesmos numero de coisas

produtos = [
    {'nome': 'p1', 'preco': 20, },
    {'nome': 'p2', 'preco': 10, },
    {'nome': 'p3', 'preco': 30, },
]

novos_produtos = [
    {'nome': produto['nome'], 'preco': produto['preco']}
    for produto in produtos
]

print(novos_produtos)
print(*novos_produtos, sep='\n')

print()
print()

novos_produtos2 = [
    {**produto, 'preco': produto['preco'] * 1.05}
    for produto in produtos
]

print(*novos_produtos2, sep='\n')

novos_produtos3 = [
    {**produto, 'preco': produto['preco'] * 1.05}
    # if produto['preco'] > 20 else produto['preco'] # Assim da errado 
    if produto['preco'] > 20 else {**produto}
    for produto in produtos
]

print(*novos_produtos3, sep='\n')

# Eu testando os kwargs e as mudanças nas dict
# print()
# print()

# for produto in produtos:
#     a = {**produto}
#     print(a)

# a['preco'] = 40
# print(a)