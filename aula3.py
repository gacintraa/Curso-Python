# Strings 

'''
Tipagem dinamica = Entende o tipo de tipagem que estamos mandando pra ele
str -> texto
dentro de aspas simples ('') ou duplas ("")
'''

#Aspas Simples
print('Ga Cint')

# Aspas Duplas 
print("Ga Cint")
print("Ga \"Cint\"") # O \ e um caractere de escape, ele vai ignorar o proximo caractere q vier apos (no caso o ")

# r
print(r"Ga \"Cint\"") # O r ele vai mostrar o caractere de escape mais pra inspecoes

# Um truque pra nao usar o caractere de escape
print(1, 'Ga "cint"') # trocar os apsas 
print(2, "Ga 'cint'", sep="\n") 
