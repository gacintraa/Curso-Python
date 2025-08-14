# Cuidados com dados mutaveis
# = - copiado o valor (imutaveis)
# = - aponta para o mesmo valor na memoria (mutavel)

# nome = 'Ga'
# # nome[1] = 'L' # da erro
# outra_var = nome # isso copia o nome para essa var
# nome = 'Cintra'
# print(nome)
# print(outra_var)

lista_a = ['Ga', 'Cintra'] # caso coloque outra lista dentro da lista_a essa sim sera imutavel
lista_b = lista_a # isso nao copia a lista a para a b
lista_c = lista_a.copy() # isso copia a lista a para a lista c 
lista_a[0] = 'Qualquer Coisa' # isso modifica os valores da lista_b
print(lista_b)
print(lista_c)