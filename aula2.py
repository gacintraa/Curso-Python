# \r\n e um separador comum que quebram a linha do windows
# \r\n -> CLRF (Windows)
# \n -> LF (Linux)
# \r = return 
# \n = linefeed
print(12, 34, 56) #Argumentos nao nomeados (?)
print(78, 910) #Simplesmente exibe na tela 
print(12, 34, 56, sep="-") #O Virgula sem o sep separa com um espaco os argumentos
print(78, 910, sep='-') #O sep escolhe um separador para separar os argumentos
print(123, sep="-", end='##s\n') #aqui ao inves de dividir entre uma linha e outra cada print ele separa por ##
print(345, sep="-", end='\n')
#Print() #nao funciona pq print com P maiusculo nao funciona