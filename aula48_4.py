# Lista pt4

lista_a = [1, 2, 3, 4]
lista_b = [5, 6, 7, 8]
lista_c = lista_a + lista_b# o + em listas ele concatena as duas listas
# lista_d = lista_a.extend(lista_b) # isso muda direto na lista a, e nao gera nenhum valor pra lissta d
#o correto seria:
lista_a.extend(lista_b) # mesma coisa que somar as listas
# print(lista_d) # isso gera um none, ou seja vc executou uma acao que nao gera nada
