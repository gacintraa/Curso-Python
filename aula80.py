"""
Exercício
Crie uma função que encontra o primeiro duplicado considerando o segundo
número como a duplicação. Retorne a duplicação considerada.
Requisitos:
    A ordem do número duplicado é considerada a partir da segunda
    ocorrência do número, ou seja, o número duplicado em si.
    Exemplo:
        [1, 2, 3, ->3<-, 2, 1] -> 1, 2 e 3 são duplicados (retorne 3)
        [1, 2, 3, 4, 5, 6] -> Retorne -1 (não tem duplicados)
        [1, 4, 9, 8, ->9<-, 4, 8] (retorne 9)
    Se não encontrar duplicados na lista, retorne -1
"""
l1 = [
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],    # -1 
    [9, 1, 8, 9, 9, 7, 2, 1, 6, 8],     # 9
    [1, 3, 2, 2, 8, 6, 5, 9, 6, 7],     # 2
    [3, 8, 2, 8, 6, 7, 7, 3, 1, 9],     # 8
    [4, 8, 8, 8, 5, 1, 10, 3, 1, 7],    # 8
    [1, 3, 7, 2, 2, 1, 5, 1, 9, 9],     # 2
    [10, 2, 2, 1, 3, 5, 10, 5, 10, 1],  # 2
    [1, 6, 1, 5, 1, 1, 1, 4, 7, 3],     # 1
    [1, 3, 7, 1, 10, 5, 9, 2, 5, 7],    # 1
    [4, 7, 6, 5, 2, 9, 2, 1, 2, 1],     # 2
    [5, 3, 1, 8, 5, 7, 1, 8, 8, 7],     # 5
    [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],    # -1
]

## Meu método (eu não me atentei ao "Crie uma função")
# for i in l1:

#     s1 = set(i)

#     if len(s1) == len(i):
#         valor_repetido = -1
#         print(valor_repetido)
#         continue

#     posicao_primeiro_repet = 999

#     for n1, j in enumerate(i):
#         for n2, k in enumerate(i):
        
#             if n2 <= n1:
#                 continue
            
#             else:

#                 if j != k:
#                     continue

#                 else:
#                     if n2 < posicao_primeiro_repet:
#                         posicao_primeiro_repet = n2
    
#     valor_repetido = i[posicao_primeiro_repet]

#     print(valor_repetido)

## Método dele 

def encontra_primeiro_duplicado(lista_numeros):
    numeros_checados = set()
    primeiro_duplicado = -1

    for numero in lista_numeros:
        if numero in numeros_checados:
            primeiro_duplicado = numero
            break 

        numeros_checados.add(numero)
        
    return primeiro_duplicado 

for lista in l1:
    print(lista, encontra_primeiro_duplicado(lista))