# copy, sorted, produtos.sort
# Exercícios
# Aumente os preços dos produtos a seguir em 10%
# Gere novos_produtos por deep copy (cópia profunda)

produtos = [
    {'nome': 'Produto 5', 'preco': 10.00},
    {'nome': 'Produto 1', 'preco': 22.32},
    {'nome': 'Produto 3', 'preco': 10.11},
    {'nome': 'Produto 2', 'preco': 105.87},
    {'nome': 'Produto 4', 'preco': 69.90},
]

# Ordene os produtos por nome decrescente (do maior para menor)
# Gere produtos_ordenados_por_nome por deep copy (cópia profunda)

# Ordene os produtos por preco crescente (do menor para maior)
# Gere produtos_ordenados_por_preco por deep copy (cópia profunda)

import copy

novos_produtos = copy.deepcopy(produtos)

for i, lista in enumerate(novos_produtos):
    novos_produtos[i]['preco'] = round(lista['preco']*1.1, 2)

print('Novos Precos', *novos_produtos, sep='\n')
print()
print()

produtos_ordenados_por_nome = copy.deepcopy(novos_produtos)
produtos_ordenados_por_preco  = copy.deepcopy(novos_produtos)

produtos_ordenados_por_nome.sort(key=lambda item: item['nome'], reverse=True)
produtos_ordenados_por_preco .sort(key=lambda item: item['preco'])

print('Ordenados por nome (desc)', *produtos_ordenados_por_nome, sep='\n')
print()
print()

print('Ordenados por preco', *produtos_ordenados_por_preco, sep='\n')
print()
print()


## solucao dele aaa

# import copy

# from dados import produtos

# # copy, sorted, produtos.sort
# # Exercícios
# # Aumente os preços dos produtos a seguir em 10%
# # Gere novos_produtos por deep copy (cópia profunda)
# produtos = [
#     {'nome': 'Produto 5', 'preco': 10.00},
#     {'nome': 'Produto 1', 'preco': 22.32},
#     {'nome': 'Produto 3', 'preco': 10.11},
#     {'nome': 'Produto 2', 'preco': 105.87},
#     {'nome': 'Produto 4', 'preco': 69.90},
# novos_produtos = [
#     {**p, 'preco': round(p['preco'] * 1.1, 2)}
#     for p in copy.deepcopy(produtos)
# ]

# # print(*produtos, sep='\n')
# # print()
# # print(*novos_produtos, sep='\n')

# # Ordene os produtos por nome decrescente (do maior para menor)
# # Gere produtos_ordenados_por_nome por deep copy (cópia profunda)
# produtos_ordenados_por_nome = sorted(
#     copy.deepcopy(produtos),
#     key=lambda p: p['nome'],
#     reverse=True
# )
# # print(*produtos, sep='\n')
# # print()
# # print(*produtos_ordenados_por_nome, sep='\n')


# # Ordene os produtos por preco crescente (do menor para maior)
# # Gere produtos_ordenados_por_preco por deep copy (cópia profunda)
# produtos_ordenados_por_preco = sorted(
#     copy.deepcopy(produtos),
#     key=lambda p: p['preco']
# )

# # FINAL

# print(*produtos, sep='\n')
# print()
# print(*novos_produtos, sep='\n')
# print()
# print(*produtos_ordenados_por_nome, sep='\n')
# print()
# print(*produtos_ordenados_por_preco, sep='\n')