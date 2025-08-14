# Sets são eficientes para remover valores duplicados
# de iteráveis.
# - Não aceitam valores mutáveis;
# - Seus valores serão sempre únicos;
# - não tem índexes;
# - não garantem ordem;
# - são iteráveis (for, in, not in)

s1 = {1, 2, 3, 3, 3, 3, 3, 1} # OS sets eliminam valores duplicados automaticamente
print(s1)

# Método de tirar duplicatas de listas usando o set 
l1 = [1, 2, 3, 3, 3, 3, 3, 1]
s2 = set(l1)
l2 = list(s1)
print(l2)
# O problema é que os sets não garantem ordem 

s1 = set('Gabriel')
print(s1)

# Sets não aceitam valores mutaveis como por exemplo listas como argumentos 
# s3 = {1, 2, 3, [123]} # Da erro lista
# s4 = {1, 2, 3, {123}} # Da erro set
s5 = {1, 2, 3, (123,)} # Não da erro tupla
print(s5)
# O Unico que aceita é tupla 

# Eles não tem indices 
s6 = {1, 2, 3}
# print(s6[1]) # Da Erro

# Porém são iteraveis, da pra saber se o set possui algum valo especifico 
print(3 in s6)
print(4 in s6)

for i in s6:
    print(i)
